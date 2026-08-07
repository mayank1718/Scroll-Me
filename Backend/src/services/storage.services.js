const ImageKit = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.ImageKit_PRIVATE_KEY,
});

async function uploadReel({ buffer, filename, foalder = "" }) {
  const file = await client.files.upload({
    file: await ImageKit.toFile(Buffer.from(buffer)),
    fileName: filename,
    foalder: foalder,
  });
  return file;
}

module.exports = { uploadReel };
