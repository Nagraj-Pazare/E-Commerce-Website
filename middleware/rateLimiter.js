import { rateLimit } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import redisClient from '../config/redisClient.js';

export const loginLimiter = rateLimit({
  windowMs: 3 * 60 * 1000,
  limit: 5,

  standardHeaders: 'draft-8',
  legacyHeaders: false,

  store: new RedisStore({ //batata hai express ko ki request count ko redis me store karo rather than tumhara local machine...
    sendCommand: (...args) => { //! ye bridges the rate-limit-redis with official redis node.js client jo redis ke raw commands execute karta hai through 👇
      console.log('Redis command:', args);

      return redisClient.sendCommand(args); //! prints the exact redis command which are executing under the hood ex SCRIPT LOAD or EVALSHA...
    },
    prefix: 'login_rate_limit:',
  }),

  handler: (req, res) => {
    return res.status(429).render('login',{
        btnDisabled: true,
    })
  },
});