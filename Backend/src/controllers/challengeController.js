import Challenge from '../models/Challenge.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';

const buildStarterChallenges = (userId) => {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  const endOfWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

  return [
    {
      userId,
      title: "Log Today's Expenses",
      description: 'Record at least one expense today to keep your log up to date.',
      type: 'daily',
      target: 1,
      progress: 0,
      xpReward: 20,
      startDate: now,
      endDate: endOfDay,
    },
    {
      userId,
      title: 'Stay Under Weekly Budget',
      description: 'Keep total spending under your weekly budget allocation for 7 days.',
      type: 'weekly',
      target: 7,
      progress: 0,
      xpReward: 100,
      startDate: now,
      endDate: endOfWeek,
    },
    {
      userId,
      title: 'Save 20% of Monthly Income',
      description: 'Reserve at least 20% of your monthly income into savings or goals.',
      type: 'monthly',
      target: 1,
      progress: 0,
      xpReward: 400,
      startDate: now,
      endDate: endOfMonth,
    },
  ];
};

export const getChallenges = asyncHandler(async (req, res) => {
  let challenges = await Challenge.find({ userId: req.user._id }).sort({ createdAt: -1 });

  if (challenges.length === 0) {
    challenges = await Challenge.insertMany(buildStarterChallenges(req.user._id));
  }

  res.json({ success: true, challenges });
});

export const createChallenge = asyncHandler(async (req, res) => {
  const { title, description, type, target, xpReward, startDate, endDate } = req.body || {};

  if (!title || !type || !target || !endDate) {
    throw new HttpError(400, 'Provide title, type, target, and endDate.');
  }

  const challenge = await Challenge.create({
    userId: req.user._id,
    title: String(title).trim(),
    description: description ? String(description).trim() : '',
    type,
    target: Number(target),
    xpReward: Number(xpReward) || 25,
    startDate: startDate ? new Date(startDate) : new Date(),
    endDate: new Date(endDate),
  });

  res.status(201).json({ success: true, challenge });
});

export const updateChallengeProgress = asyncHandler(async (req, res) => {
  const challenge = await Challenge.findOne({ _id: req.params.id, userId: req.user._id });

  if (!challenge) {
    throw new HttpError(404, 'Challenge not found.');
  }

  const increment = Number(req.body?.increment ?? 1);
  challenge.progress = Math.min(challenge.target, challenge.progress + Math.max(0, increment));
  if (challenge.progress >= challenge.target) {
    challenge.status = 'completed';
  }

  await challenge.save();
  res.json({ success: true, challenge });
});

export const deleteChallenge = asyncHandler(async (req, res) => {
  const deleted = await Challenge.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!deleted) {
    throw new HttpError(404, 'Challenge not found.');
  }
  res.json({ success: true, message: 'Challenge deleted.' });
});
