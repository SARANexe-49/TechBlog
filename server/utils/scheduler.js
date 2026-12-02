const cron = require('node-cron');
const Post = require('../models/Post');

// runs every minute and publishes the posts whose scheduled time has come
function startScheduler() {
  cron.schedule('* * * * *', async () => {
    try {
      const posts = await Post.find({
        status: 'scheduled',
        scheduledAt: { $lte: new Date() },
      });

      for (const post of posts) {
        post.status = 'published';
        post.publishedAt = post.scheduledAt;
        await post.save();
        console.log('Auto published:', post.title);
      }
    } catch (err) {
      console.log('Scheduler error:', err.message);
    }
  });
}

module.exports = startScheduler;
