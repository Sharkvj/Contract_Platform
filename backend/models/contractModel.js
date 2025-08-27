import db from "../config/db.js";




export const createContract = async ({ client_id, freelancer_id, payment_terms, delivery_timeline, revision_policy, contract_code }) => {
  try {
    const [result] = await db.query(
      `INSERT INTO contracts 
       (contract_code, client_id, freelancer_id, payment_terms, delivery_timeline, revision_policy, status, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, 'Pending', NOW())`,
      [contract_code, client_id, freelancer_id, payment_terms, delivery_timeline, revision_policy]
    );
    return { insertId: result.insertId, contract_code };
  } catch (error) {
    console.error("DB Insert Error:", error);
    throw error;
  }
};
export const getContractsByFreelancer = async (freelancerId) => {
  const [rows] = await db.query(`SELECT c.*, u.name as client_name
    FROM contracts c
    LEFT JOIN users u ON c.client_id = u.id
    WHERE c.freelancer_id = ? ORDER BY c.created_at DESC`, [freelancerId]);
  return rows;
};

export const getContractById = async (id) => {
  const [rows] = await db.query("SELECT * FROM contracts WHERE id = ?", [id]);
  return rows[0];
};

export const signContract = async (id) => {
  const [result] = await db.query("UPDATE contracts SET status='Signed', signed_at=NOW() WHERE id = ? AND status != 'Signed'", [id]);
  return result.affectedRows;
};
