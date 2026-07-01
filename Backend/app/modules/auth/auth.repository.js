import { userModel } from "../user/user.model.js";

class AuthRepository{
  
  async findByEmail(email){
    return await userModel.findOne({email});
  }

  async findByUsername(userName){
    return await userModel.findOne({userName})
  }

  async createUser(userData){
    return userModel.create(userData);
  }

  async findById(id){
    return userModel.findById(id);
  }

}

export default AuthRepository;