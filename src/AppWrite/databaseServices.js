import conf from "../configure/conf";
import { Client, ID, TablesDB, Storage, Query } from "appwrite";

export class DatabaseService {
    client = new Client();
    tablesDB;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.appWriteUrL)
            .setProject(conf.appWriteProjectId);
        this.tablesDB = new TablesDB(this.client);
        this.storage = new Storage(this.client);
    }

    async createBlog({ title, slug, content, featuredImage, status, userId }) {
        try {
            return await this.tablesDB.createRow({
                databaseId: conf.appWriteDatabaseId,
                tableId: conf.appWriteTableId,
                rowId: slug,
                data: { title, content, featuredImage, status, userId },
            });
        } catch (error) {
            console.log("error in createBlog databaseServices-file", error);
            throw error;
        }
    }

    async updateBlog(slug, { title, content, featuredImage, status }) {
        try {
            return await this.tablesDB.updateRow({
                databaseId: conf.appWriteDatabaseId,
                tableId: conf.appWriteTableId,
                rowId: slug,
                data: { title, content, featuredImage, status },
            });
        } catch (error) {
            console.log("error in updateBlog databaseServices-file", error);
            throw error;
        }
    }

    async deleteBlog(slug) {
        try {
            await this.tablesDB.deleteRow({
                databaseId: conf.appWriteDatabaseId,
                tableId: conf.appWriteTableId,
                rowId: slug,
            });
            return true;
        } catch (error) {
            console.log("error in deleteBlog databaseServices-file", error);
            throw error;
        }
    }

    async getBlog(slug) {
        try {
            return await this.tablesDB.getRow({
                databaseId: conf.appWriteDatabaseId,
                tableId: conf.appWriteTableId,
                rowId: slug,
            });
        } catch (error) {
            console.log("error in getBlog databaseServices-file", error);
            throw error;
        }
    }

    async getBlogs(queries = [Query.equal("status", "active")]) {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appWriteDatabaseId,
                tableId: conf.appWriteTableId,
                queries,
            });
        } catch (error) {
            console.log("error in getBlogs databaseServices-file", error);
            throw error;
        }
    }

    async uploadFile(file) {
        try {
            return await this.storage.createFile({
                bucketId: conf.appWriteBucketId,
                fileId: ID.unique(),
                file,
            });
        } catch (error) {
            console.log("error in uploadFile databaseServices-file", error);
            throw error;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.storage.deleteFile({
                bucketId: conf.appWriteBucketId,
                fileId,
            });
            return true;
        } catch (error) {
            console.log("error in deleteFile databaseServices-file", error);
            throw error;
        }
    }

    previewFile(fileId) {
        return this.storage.getFilePreview({
            bucketId: conf.appWriteBucketId,
            fileId,
        });
    }
}

const databaseServ = new DatabaseService();
export default databaseServ;