import conf from "../configure/conf";
import {Client,ID,TablesDB,Storage,Query} from "appwrite";

export class DatabaseService{
    client= new Client();
    database;
    storage;
    constructor(){
        this.client.setEndpoint(conf.appWriteUrL).setProject(conf.appWriteProjectId);
        this.database=new TablesDB(this.client);
        this.storage=new Storage(this.client);

    }

    async createBlog({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.database.createRow(
                conf.appWriteDatabaseId,
                conf.appWriteTableId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            )
        } catch (error) {
            console.log("error in CreateBlog databaseServices-file",error);
            throw error;
        }
    }

    async updateBlog(slug,{title,content,featuredImage,status}){
        try {
            return await this.database.updateRow(
                conf.appWriteDatabaseId,
                conf.appWriteTableId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    
                }
            )
        } catch (error) {
            console.log("error in UpdateBlog databaseServices-file",error);
            throw error;
        }

    }

    async deleteBlog(slug){
        try {
           await this.database.deleteRow(
                conf.appWriteDatabaseId,
                conf.appWriteTableId,
                slug,
                
            )
            return true;
        } catch (error) {
            console.log("error in DeleteBlog databaseServices-file",error);
            throw error;
           
        }
    }

    async getBlog(slug){
        try {
            return await this.database.getRow(
                conf.appWriteDatabaseId,
                conf.appWriteTableId,
                slug,
                
            )
           
        } catch (error) {
            console.log("error in getBlog databaseServices-file",error);
            throw error;
           
        }
    }

    async getBlogs(queries = [Query.equal("status", "active")]){
        try {
             return await this.database.listRows(
                conf.appWriteDatabaseId,
                conf.appWriteTableId,
                queries
             )
            
        } catch (error) {
            console.log("error in getBlogs databaseServices-file",error);
            throw error;
        }
    }

    async uploadFile(file){
        try {
            return await this.storage.createFile(
                conf.appWriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("error in uploadFile databaseServices-file",error);
            throw error;
        }
    }

    async deleteFile(fileId){
        try {
            return await this.storage.deleteFile(
                conf.appWriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("error in uploadFile databaseServices-file",error);
            throw error;
        }
    }

    async previewFile(fileId){
        return this.bucket.getFilePreview(
            conf.appWriteBucketId,
            fileId
        )
    }




}

const databaseServ=new DatabaseService();
export default DatabaseService