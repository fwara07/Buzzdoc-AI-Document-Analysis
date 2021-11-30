import * as functions from 'firebase-functions';
import {
  welcomeTemplateId,
  teamInviteTemplateId,
  postmarkClient,
} from '../config';

export const sendWelcomeEmail = (user) => {
  // Send welcome email
  const emailTemplate = {
    From: 'info@buzzdoc.io',
    To: user.email,
    TemplateId: welcomeTemplateId,
    TemplateModel: {
      product_url: 'https://www.buzzdoc.io/',
      product_name: 'Buzzdoc',
      name: user.name,
      action_url: 'https://www.buzzdoc.io/account/billing',
      support_email: 'info@buzzdoc.io',
      sender_name: 'Jake',
      help_url: 'https://www.buzzdoc.io/',
      company_name: 'Buzzdoc Document Analysis',
      company_address: '',
      login_url: 'https://www.buzzdoc.io/login',
    },
  };

  return postmarkClient.sendEmailWithTemplate(emailTemplate);
};

// Sends email via HTTP. Can be called from frontend code.
export const sendTeamInviteEmail = functions.https.onCall(
  async (data, context) => {
    if (!context?.auth?.token?.email) {
      throw new functions.https.HttpsError(
        'failed-precondition',
        'Must be logged with an email address'
      );
    }

    const emailTemplate = {
      From: 'info@buzzdoc.io',
      To: data.emailTo,
      TemplateId: teamInviteTemplateId,
      TemplateAlias: 'user-invitation',
      TemplateModel: {
        product_url: 'https://www.buzzdoc.io/',
        product_name: 'Buzzdoc',
        name: '',
        invite_sender_name: data.teamOwnerName,
        invite_sender_organization_name: data.teamName,
        action_url: `https://www.buzzdoc.io/signup?teamId=${data.teamId}&email=${data.emailTo}`,
        support_email: 'https://www.buzzdoc.io/',
        live_chat_url: 'https://www.buzzdoc.io/',
        help_url: 'https://www.buzzdoc.io/',
        company_name: 'Buzzdoc Document Analysis',
        company_address: '',
      },
    };

    await postmarkClient.sendEmailWithTemplate(emailTemplate);
    return { success: true };
  }
);
