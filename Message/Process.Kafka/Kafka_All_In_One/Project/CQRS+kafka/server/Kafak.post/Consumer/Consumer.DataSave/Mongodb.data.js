import {  RegisterGet } from '../../../server/Command/Model/Student.js';

export const createUserService = async (data) => {

    try {
          return await user.create(data);

    } catch (error) {
    console.log(error)
    }

};
