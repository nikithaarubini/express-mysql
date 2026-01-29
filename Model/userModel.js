import db from '../Db/db.js';
const table = "users";
class UserModel {
    static async createUser({ name, email, password }) {
        const sql = `INSERT INTO ${table}(name, email, password) values (?, ?, ?)`
        const[result] = await db.execute(sql, [name, email, password]);
        //[inserted , rows, affected]
        return result.insertId;
    }
}
export default UserModel;