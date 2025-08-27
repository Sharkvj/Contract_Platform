import * as Contract from "../models/contractModel.js";
import db from "../config/db.js";


export const create = async (req, res) => {
  try {
    const user = req.user;
    if (!user || user.role !== "client") {
      return res.status(403).json({ message: "Only clients can create contracts" });
    }

    const { freelancer_id, payment_terms, delivery_timeline, revision_policy } = req.body;

    // ✅ Check if freelancer exists
    const [rows] = await db.query("SELECT * FROM users WHERE id = ? AND role = 'freelancer'", [freelancer_id]);
    if (rows.length === 0) {
      return res.status(400).json({ message: "Please select a valid freelancer ID" });
    }

    const contract_code = "CTR-" + Date.now();

    const result = await Contract.createContract({
      client_id: user.id,
      freelancer_id,
      payment_terms,
      delivery_timeline,
      revision_policy,
      contract_code
    });

    res.json({
      message: "Contract created successfully",
      contractId: result.insertId,
      contract_code: result.contract_code
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


export const listForFreelancer = async (req, res) => {
  try {
    const user = req.user;
    // ensure only freelancer can access their list
    if (!user || user.role !== "freelancer") return res.status(403).json({ message: "Only freelancers allowed" });
    const list = await Contract.getContractsByFreelancer(user.id);
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const sign = async (req, res) => {
  try {
    const user = req.user;
    if (!user || user.role !== "freelancer") return res.status(403).json({ message: "Only freelancers can sign" });

    const id = req.params.id;
    // optionally verify that freelancer owns this contract
    const contract = await Contract.getContractById(id);
    if (!contract) return res.status(404).json({ message: "Contract not found" });
    if (contract.freelancer_id !== user.id) return res.status(403).json({ message: "Not your contract" });
    if (contract.status === "Signed") return res.status(400).json({ message: "Already signed" });

    const affected = await Contract.signContract(id);
    if (affected) return res.json({ message: "Contract signed" });
    return res.status(500).json({ message: "Failed to sign" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// export const create = async (req, res) => {
//   try {
//     const user = req.user;
//     if (!user || user.role !== "client") {
//       return res.status(403).json({ message: "Only clients can create contracts" });
//     }

//     const { freelancer_id, payment_terms, delivery_timeline, revision_policy } = req.body;

//     const contract_code = "CTR-" + Date.now();

//     const result = await Contract.createContract({
//       client_id: user.id,
//       freelancer_id,
//       payment_terms,
//       delivery_timeline,
//       revision_policy,
//       contract_code
//     });

//     res.json({
//       message: "Contract created",
//       contractId: result.insertId,
//       contract_code: result.contract_code
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// Optional: separate addContract without auth
export const addContract = async (req, res) => {
  try {
    const { clientId, freelancerId, paymentTerms, deliveryTimeline, revisionPolicy } = req.body;
    const contract_code = "CTR-" + Date.now();

    const result = await Contract.createContract({
      client_id: clientId,
      freelancer_id: freelancerId,
      payment_terms: paymentTerms,
      delivery_timeline: deliveryTimeline,
      revision_policy: revisionPolicy,
      contract_code
    });

    res.status(201).json({
      message: "Contract created successfully",
      contractId: result.insertId,
      contract_code: result.contract_code
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create contract" });
  }
};