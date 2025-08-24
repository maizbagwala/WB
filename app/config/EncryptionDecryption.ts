const CryptoJS = require('crypto-js');

const secretKey = 'dataEncrypt01001'; //secrete key for encryption and decryption

function encrypt(text: string) {
  // let secretKey = config.get("dataEncrypt.key") as string;
  // secretKey = await modifySecretKey(secretKey);
  const keyutf = CryptoJS.enc.Utf8.parse(secretKey);
  const iv = CryptoJS.enc.Utf8.parse('678025308de70905');
  const encrypted = CryptoJS.AES.encrypt(text, keyutf, {
    iv: iv,
    padding: CryptoJS.pad.Pkcs7,
    mode: CryptoJS.mode.CBC,
  }).toString();

  return encrypted;
}

/** Function to Decrypt the data */
function decrypt(text: string) {
  if (!text) {
    return '';
  }
  try {
    // let secretKey = config.get("dataEncrypt.key") as string;
    const keyUtf = CryptoJS.enc.Utf8.parse(secretKey);
    const iv = CryptoJS.enc.Utf8.parse('678025308de70905');
    if (text) {
      const decrypted = CryptoJS.AES.decrypt(text, keyUtf, {
        iv: iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      });
      return decrypted.toString(CryptoJS.enc.Utf8);
    }
  } catch (error) {
    console.error('Error decrypting text:', error);
    throw error;
  }
}

export const encryptByText = async (text: string) => {
  console.log('text', text);
  let a = text.split('');
  console.log('text s', a);
  let ae = await Promise.all(
    a.map(async v => {
      return await encrypt(v);
    }),
  );
  return ae.join(''); // Join with space or any delimiter
};

export const decryptByText = async (encryptedText: string) => {
  // Split the concatenated encrypted text back into its components
  let encryptedComponents = encryptedText.split('=='); // Split by the same delimiter used in encryption
  let decryptedComponents = await Promise.all(
    encryptedComponents.map(async comp => {
      return decrypt(comp + '==');
    }),
  );
  return decryptedComponents.join(''); // Join decrypted components back into original text
};

export default {
  encrypt,
  decrypt,
  encryptByText,
  decryptByText,
};
