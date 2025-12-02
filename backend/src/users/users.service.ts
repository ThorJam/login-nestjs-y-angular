import { Injectable } from '@nestjs/common';
import { SignUpDto } from './dto/signUp.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../users/schemas/schema.user';
import { Model } from 'mongoose';


@Injectable()
export class UsersService {

  constructor(@InjectModel(User.name) private userModel: Model<User>) {

  }


  async create(user: SignUpDto) {
    const userFound = await this.userModel.findOne({ email: user.email }).exec();
    if (userFound) throw new BadRequestException('User already exists');
    const newUser = new this.userModel(user);
    return await newUser.save();
  }

  async findAll() {
    return await this.userModel.find().select('-password -__v').exec();
  }

  async findById(id: string) {
    return await this.userModel.findById(id).exec();
  }


  async findByEmail(email: string) {
    return await this.userModel.findOne({ email }).exec();
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec();
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
