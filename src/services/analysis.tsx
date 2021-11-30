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
    questions: [null],
    notes: [null],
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
