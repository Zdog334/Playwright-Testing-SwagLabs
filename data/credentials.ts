import { IUser } from '../utils/types';

export const users: { [key: string]: IUser } = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  glitched: { username: 'performance_glitch_user', password: 'secret_sauce'},
};
