import conf from "../configure/conf";
import {Client,Account,ID} from "appwrite";

export class AuthServices{
    client=new Client();
    account;
    constructor(){
        this.client.setEndpoint(conf.appWriteUrL).setProject(conf.appWriteProjectId);
        this.account=new Account(this.client)
    }

    async createAccount({email,password,name}){
        try {
            const userAccount=await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name
                });
            if(userAccount){
                return this.login({email,password})
            }else {
                return userAccount;
            }
        } catch (error) {
            console.log("error in CreateAccount authservices-file",error);
            throw error;
        }
    }

    async login({email,password}){
        try {
            return await this.account.createEmailPasswordSession({ email, password });
        } catch (error) {
            console.log("error in login authservices-file",error)
            throw error;
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("error in getCurrentUser authservices-file",error)
        
        }

        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.log("error in logout authservices-file",error)
            throw error;
        }
    }

}

const authServices=new AuthServices();

export default authServices;