import express from 'express'
import { getUsersWithQuery  } from '../../Query/controller/Get.Method/Adavance.Get.method.js'

export const router = express.Router()

router.get('/get',  getUsersWithQuery )