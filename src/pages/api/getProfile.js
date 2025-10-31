import { MongoClient } from 'mongodb';

export default async function handler(req, res) {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
  const MONGODB_DB = 'Mysystem';

  if (req.method === 'GET') {
    try {
      const client = await MongoClient.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
      const db = client.db(MONGODB_DB);
      const collection = db.collection('profile');
      const profileName = 'Maheshwaran G';
      const profile = await collection.findOne({ profileName });
      if (!profile) {
        console.error("Profile not found");
        return res.status(404).json({ message: 'Profile not found' });
      }

      await client.close();
      res.status(200).json(profile);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: 'Error fetching profile' });
    }
  } else if (req.method === 'POST') {
    try {
      const { type, count } = req.body;

      if (typeof count !== 'number' || !['strength', 'stamina', 'brain', 'level'].includes(type)) {
        console.error("Invalid input:", { type, count });
        return res.status(400).json({ error: 'Invalid input' });
      }

      const client = await MongoClient.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
      const db = client.db(MONGODB_DB);
      const collection = db.collection('profile');
      const profileName = 'Maheshwaran G';

      const profile = await collection.findOne({ profileName });
      if (!profile) {
        console.error("Profile not found");
        await client.close();
        return res.status(404).json({ message: 'Profile not found' });
      }

      console.log("Original profile before update:", profile);

      const fieldMap = {
        strength: 'basicFoundation.strengthPoints',
        stamina: 'basicFoundation.staminaPoints',
        brain: 'basicFoundation.brainPoints',
      };

      let updateFields = {};

      if (type === 'level') {
        updateFields = {
          $inc: {
            'basicFoundation.strengthPoints': count,
            'basicFoundation.staminaPoints': count,
            'basicFoundation.brainPoints': count,
            currentXP: 50,
          },
        };
      } else {
        const fieldToUpdate = fieldMap[type];
        updateFields = {
          $inc: {
            [fieldToUpdate]: count,
            currentXP: count,
          },
        };
      }

      const updatedProfile = await collection.findOneAndUpdate(
        { profileName },
        updateFields,
        { returnDocument: 'after' }
      );

      if (updatedProfile.currentXP > updatedProfile.maxXP) {
        const levelIncrement = 1;
        const newLevel = updatedProfile.level + levelIncrement;
        const newCurrentXP = updatedProfile.currentXP - updatedProfile.maxXP;
        const newMaxXP = newLevel * 100;

        // Determine exerciseCount based on the new level
        let exerciseCount;
        if (newLevel >= 1 && newLevel <= 10) {
          exerciseCount = 10;
        } else if (newLevel >= 11 && newLevel <= 20) {
          exerciseCount = 20;
        } else if (newLevel >= 21 && newLevel <= 30) {
          exerciseCount = 30;
        } else {
          exerciseCount = Math.floor(newLevel / 10) * 10;
        }

        const finalUpdate = await collection.findOneAndUpdate(
          { profileName },
          {
            $set: {
              level: newLevel,
              currentXP: newCurrentXP,
              maxXP: newMaxXP,
              exerciseCount: exerciseCount,
            },
          },
          { returnDocument: 'after' }
        );

        console.log("Profile after leveling up:", finalUpdate.value);
      }

      await client.close();

      res.status(200).json({
        message: `${type.charAt(0).toUpperCase() + type.slice(1)} points and XP updated successfully`,
        profile: updatedProfile.value,
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: 'Error updating points' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
