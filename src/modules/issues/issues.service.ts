import { pool } from "../../db/index.js";

const createIssuesintoDB = async (payload: any) => {
  const { title, description, type, reporter_id } = payload;

  const result = await pool.query(
    `
    INSERT INTO issues(title, description, type, reporter_id)
    VALUES($1, $2, $3, $4)
    RETURNING *
    `,
    [title, description, type, reporter_id]
  );

  return result.rows[0];
};


// const getissuesfromdb = async (
//   sortBy?: string,
//   sortOrder?: string
// ) => {
//   let query = `SELECT * FROM issues`;

//   const order =
//     sortOrder?.toLowerCase() === "asc" ? "ASC" : "DESC";

//   const allowedColumns = ["created_at"];

//   if (sortBy && allowedColumns.includes(sortBy)) {
//     query += ` ORDER BY ${sortBy} ${order}`;
//   }

//   console.log("FINAL QUERY:", query); // 👈 debug

//   return await pool.query(query);
// };


// const ORDER_MAP: Record<string, string> = {
//     asc: "ASC",
//     desc: "DESC",
//     newest: "DESC",
//     oldest: "ASC",
// };

// const ALLOWED_COLUMNS = ["created_at", "updated_at", "priority"]; 

const ALLOWED_SORT = ["newest", "oldest"];
const ALLOWED_TYPE = ["bug", "feature_request"];
const ALLOWED_STATUS = ["open", "in_progress", "resolved"];

const getissuesfromdb = async (sort?: string, type?: string, status?: string) => {

    // Validation — invalid value দিলে default এ fallback
    const validSort = sort && ALLOWED_SORT.includes(sort) ? sort : "newest";
    const validType = type && ALLOWED_TYPE.includes(type) ? type : undefined;
    const validStatus = status && ALLOWED_STATUS.includes(status) ? status : undefined;

    const order = validSort === "oldest" ? "ASC" : "DESC";

    let query = `SELECT * FROM issues WHERE 1=1`;
    const params: any[] = [];
    let i = 1;

    if (validType) {
        query += ` AND type = $${i++}`;
        params.push(validType);
    }

    if (validStatus) {
        query += ` AND status = $${i++}`;
        params.push(validStatus);
    }

    query += ` ORDER BY created_at ${order}`;

    const issuesResult = await pool.query(query, params);

    const issues = issuesResult.rows;

     if (issues.length === 0) {
      return [];
    }


        const reporterIds = [
      ...new Set(issues.map((i) => i.reporter_id)),
    ];

       const usersResult = await pool.query(
      `
      SELECT id, name, role
      FROM users
      WHERE id = ANY($1)
      `,
      [reporterIds]
    );

     const userMap = new Map();

    usersResult.rows.forEach((user) => {
      userMap.set(user.id, user);
    });

    /**
     * Step 5: format response
     */
    const formatted = issues.map((issue) => {
      const user = userMap.get(issue.reporter_id);

      return {
        id: issue.id,
        title: issue.title,
        description: issue.description,
        type: issue.type,
        status: issue.status,

        reporter: {
          id: user?.id,
          name: user?.name,
          role: user?.role,
        },

        created_at: issue.created_at,
        updated_at: issue.updated_at,
      };
    });

    return formatted;

};



const getsingleissuefromDB= async(id:string)=>{

  const result = await pool.query(
    `
      SELECT * FROM issues WHERE id=$1
    `,
    [id],
  );

  const singleissue = result.rows[0];

  const reportresult = await pool.query(
    `SELECT id,name,email FROM users WHERE id=$1
    `,
    [singleissue.reporter_id]
  )
  const issuewithreporter={
    ...singleissue,
    reporter: reportresult.rows[0],
  }

  return issuewithreporter;
 

};



const updateissuefromDB= async(payload:any)=>{

    const { title, description, type, id } = payload;

    const result = await pool.query(
    `
      UPDATE issues
      SET title=$1,
          description =$2,
          type = $3
          
          
      WHERE id=$4
      RETURNING *;
    `,
    [title,description,type,id],

    
  );

  return result;
 

};



const deleteissuesfromDB= async(id:string)=>{

   

    const result = await pool.query(
    `
    DELETE FROM issues WHERE id=$1
      
    `,
    [id],

    
  );

  return result;
 

};

export const issuesService = {
  createIssuesintoDB,
  getissuesfromdb,
  getsingleissuefromDB,
  updateissuefromDB,
  deleteissuesfromDB
  
};

