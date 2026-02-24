import { Account, Avatars, Client, Databases, ID } from 'react-native-appwrite';
import { appwriteConfig } from './appwriteconfig';


const client = new Client();
client
  .setEndpoint(appwriteConfig.endpoint)
  .setProject(appwriteConfig.projectId)
  .setPlatform(appwriteConfig.platform);

const account = new Account(client);
const avatars = new Avatars(client);
const database = new Databases(client);


export const createUser = async (email, password, username) => {

    try {
      const newAccount = await account.create(
        ID.unique(),
        email,
        password,
        username
      );
  
      if (!newAccount) throw new Error("Account creation failed");
  
      const avatarUrl = avatars.getInitials(username);
  
      await Signin(email, password);
  
      const newUser = await database.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.userCollectionId,
        ID.unique(),
        {
          accountid: newAccount.$id,
          email,
          username,
          avatar: avatarUrl
        }


      );
  
      return newUser;
    } catch (error) {
      throw new Error(error.message);
    }
  };

export const Signin = async (email,password)=>{
    try {
        const session = await account.createEmailPasswordSession(email,password)
        return session;
    } catch (error) {
        console.error("Error in Signin:", error.message);
        throw new Error(error.message);
    }
}