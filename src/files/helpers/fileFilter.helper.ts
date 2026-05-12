export const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: Function,
) => {
  //console.log({ file });

  if (!file) return callback(new Error('File is empty'), false);

  const fileEptension = file.mimetype.split('/')[1];

  const validExtensions = ['jpg', 'jpeg', 'png', 'gif'];

  if (validExtensions.includes(fileEptension)) {
    callback(null, true);
  }

  callback(null, false);
};
