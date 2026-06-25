// import { createUserService } from '../repository/datastore.js'
import {  createUserService  } from '../Store.Producer/Store.js'
// import { bloom } from '../bloomFliter/bloom.js';
import redis from '../../../Conifg/redis.connect/connect.js';


export const createUser = async (req, res) => {

  const { name, email } = req.body;

  const idempotencyKey =
    req.headers["idempotency-key"];

  const cacheKey =
    `idempotency:${idempotencyKey}`;

  const processed =
    await redis.get(cacheKey);

  if (processed) {

    return res.status(409).json({
      success: false,
      message: "Duplicate request"
    });

  }

  // if (bloom.mightContain(`email:${email}`)) {

  //   const existingUser =
  //     await User.findOne({ email });

  //   if (existingUser) {

  //     return res.status(409).json({
  //       success: false,
  //       message: "Email already exists"
  //     });

  //   }
  // }

  const lockKey = `lock:user:${email}`;

  const lock = await redis.set(
  lockKey,
  "1",
  "EX",
  10,
  "NX"
);


  if (!lock) {

    return res.status(429).json({
      success: false,
      message: "Request already being processed"
    });

  }

  let result;

  try {

    result = await createUserService ({
      name,
      email
    });


    console.log(result)
    await redis.setEx(
      cacheKey,
      60,
      JSON.stringify({
        userId: result._id
      })
    );

    // bloom.add(`email:${email}`);
    // bloom.add(`user:${result._id}`);

    return res.status(201).json({
      success: true,
      data: result
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  } finally {
  await redis.del(lockKey);   // ✅ FIXED
}
};