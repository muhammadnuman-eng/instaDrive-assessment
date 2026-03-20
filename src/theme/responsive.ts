import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const baseWidth = 390;
const baseHeight = 844;

export const rw = (size: number) => (width / baseWidth) * size;
export const rh = (size: number) => (height / baseHeight) * size;
export const rfs = (size: number) => Math.round(rw(size));

