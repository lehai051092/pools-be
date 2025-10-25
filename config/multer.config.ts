import { diskStorage } from 'multer';
import { v4 as uuidv4 } from 'uuid';

export const multerOptions = {
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, callback) => {
      const extension = file.originalname.split('.').pop();
      const filename = uuidv4() + '.' + extension;
      callback(null, filename);
    },
  }),
};
