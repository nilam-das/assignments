import { Client } from "pg";
import config from '../config/config.json' with {type:'json'};
import { horrorMovieList } from '../commons/queries.ts';
export class DBCommons{
    async getData(query: string): Promise<any> {
        //create a configuration to connect with the database.
        const dbConfig= new Client({
            host:config.db.host,
            port:config.db.port,
            database:config.db.database,
            user:config.db.username,
            password:config.db.password
        })
        //connect  with the databases by using the above connection URL
        await dbConfig.connect();

        //exxcute the query  and store the database results in one of the variables.
        const data=await dbConfig.query(query);

        //close the database connection.
        await dbConfig.end();

        //return the records recived from the database
        return data.rows;
    }

}