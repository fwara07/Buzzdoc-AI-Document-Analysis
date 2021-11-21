import { auth, db } from 'config/firebase';
import { makeId } from 'utils/makeId';

export const createAnalysis = async (data: {
  name: string;
  pdfUrl: string;
}): Promise<any> => {
  const name = data.name;
  const pdfUrl = data.pdfUrl;
  const id = makeId(name);
  const createdAt = Date.now();
  const completed = false;
  const tools = {
    uid: auth.currentUser.uid,
    email: auth.currentUser.email,
    summaries: [null],
    keywords: [null],
    explainations: [null],
    notes: [null],
    checkList: {
      General: {
        'Are the parties properly identified?': false,
        'Are any capitalized terms not defined?': false,
        'Are the signature blocks correct?': false,
        'Are references to exhibits and schedules correct? Are they attached?': false,
        'Have you double checked all mathematical formulas?': false,
      },
      'Term & Termination': {
        'Is the term and expiration identified?': false,
        'Can you terminate early?': false,
        'Can the other party terminate early?': false,
        'What are the rights of the parties following an early termination?': false,
      },
      'Action Terms': {
        'Are your performance obligations accurate?': false,
        'Are the other party’s performance obligations accurate?': false,
        'Are the payment terms accurate?': false,
        'Are the payment dates and payment methods accurate?': false,
        'Are expenses reimbursable?': false,
      },
      'Other Legal Terms (may not apply)': {
        'Is there a well-drafted confidentiality provision?': false,
        'Is there a non-compete and/or non-solicitation?': false,
        'Who will own the intellectual property created under the agreement?': false,
        'Are indemnifications provided?': false,
        'Is insurance required? Should it be?': false,
      },
      'Boilerplate Provisions': {
        'Are the “boilerplate” provisions present?': false,
        'Do you agree to the governing law, jurisdiction, and venue?': false,
        'Do you want an attorneys fee provision?': false,
        'If the agreement is an MSA to which SOWs will be attached, is it clear which precedes the other if the MSA and SOW have conflicting terms?': false,
      },
    },
  };
  // alert(JSON.stringify({ id, name, pdfUrl, ownerId, tools }));
  try {
    const data = {
      id,
      name,
      pdfUrl,
      createdAt,
      completed,
      tools,
    };
    localStorage.setItem('analysisID', id);
    return await db
      .collection('analysis')
      .doc(auth.currentUser.uid)
      .collection('userAnalysis')
      .doc(id)
      .set(data);
  } catch (error) {
    // alert(JSON.stringify(error));
    console.error(error);
    return error;
  }
};

export const updateAnalysis = (id: string, data: any): Promise<any> => {
  return db
    .collection('analysis')
    .doc(auth.currentUser.uid)
    .collection('userAnalysis')
    .doc(id)
    .update(data);
};

export const getAnalysis = (analysisId: string): Promise<any> => {
  return db
    .collection('analysis')
    .doc(auth.currentUser.uid)
    .collection('userAnalysis')
    .doc(analysisId)
    .get()
    .then((doc) => doc.data());
};

export const getAllUserAnalysis = async (userID: string): Promise<any> => {
  console.log('getting user anlysis....');
  return await db
    .collection('analysis')
    .doc(userID)
    .collection('userAnalysis')
    .get()
    .then((querySnapshot) => querySnapshot.docs.map((doc) => doc.data()));
};
