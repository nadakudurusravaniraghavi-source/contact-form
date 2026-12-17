// validate.js: the rules of the form, as plain functions with no page in them. Each check takes what the
// visitor typed and gives back the message to show, or '' (empty text) when the value is fine. check.mjs
// tests each function on its own; main.js shows the messages on the page.

export const NAME_MIN = 2;
export const NAME_MAX = 80;
export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 1000;
export const SUBJECTS = ['repair', 'booking', 'shop', 'other'];
export const FIELDS = ['name', 'email', 'subject', 'message'];       // the order of the fields on the page

// A message should say what to do, in the visitor's words: "Enter your email address", not "Invalid input".
// Every check first takes the spaces off both ends of the value: a name of three spaces is no name.

// TODO 2: two checks.
//   checkName(value):  'Enter your name' when nothing is left after the trim;
//     'Your name needs at least 2 characters' when it is shorter than NAME_MIN;
//     'Your name can have at most 80 characters' when it is longer than NAME_MAX; else ''.
//   checkEmail(value): 'Enter your email address' when empty; else test it with this pattern, which wants
//     something, an @, then at least two parts with a dot between them (name@example.com):
//       /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/
//     'Enter an email address like name@example.com' when it does not match; else ''.
//     A pattern only checks the shape. Only sending an email proves the address is real.
export function checkName(value) {
  const name = String(value ?? '').trim();
  if (name === '') return 'Enter your name';
  if (name.length < NAME_MIN) return `Your name needs at least ${NAME_MIN} characters`;
  if (name.length > NAME_MAX) return `Your name can have at most ${NAME_MAX} characters`;
  return '';
}

export function checkEmail(value) {
  const email = String(value ?? '').trim();
  if (email === '') return 'Enter your email address';
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)) return 'Enter an email address like name@example.com';
  return '';
}

// TODO 3: two more.
//   checkSubject(value): '' when value is one of SUBJECTS; else 'Choose what your message is about'. The
//     first option of the list has the value '', so a visitor who never chose gets the message.
//   checkMessage(value): count the characters after the trim, n:
//     'Write your message' when n is 0;
//     'Write at least 20 characters (you have 7)' when n is below MESSAGE_MIN (with the real n);
//     'Make it 1000 characters or fewer (you have 1012)' when n is above MESSAGE_MAX; else ''.
export function checkSubject(value) {
  return SUBJECTS.includes(String(value ?? '').trim()) ? '' : 'Choose what your message is about';
}

export function checkMessage(value) {
  const n = String(value ?? '').trim().length;
  if (n === 0) return 'Write your message';
  if (n < MESSAGE_MIN) return `Write at least ${MESSAGE_MIN} characters (you have ${n})`;
  if (n > MESSAGE_MAX) return `Make it ${MESSAGE_MAX} characters or fewer (you have ${n})`;
  return '';
}

// The check for each field, by its name: CHECKS.email('kavya@') gives the message for that value. Written
// for you; main.js uses it to check one field when the visitor leaves it.
export const CHECKS = { name: checkName, email: checkEmail, subject: checkSubject, message: checkMessage };

// TODO 4: the whole form.
//   checkForm(values): values is { name, email, subject, message }, the text of each field. Give back an
//     object with one entry for each field that has a problem, field name to message, in the order of
//     FIELDS: checkForm({ name: '', email: 'a@b.co', subject: '', message: '...' }) gives
//     { name: 'Enter your name', subject: 'Choose what your message is about' }. All fine: {}.
//   summaryText(errors): the title of the summary: '' with no problems, 'There is 1 problem with the form'
//     with one, and 'There are 3 problems with the form' with more.
//   charactersLeft(text, max): the counter under the message box, counting the text after the trim, as
//     checkMessage does: '1000 characters left', '1 character left', '0 characters left',
//     '1 character too many', '12 characters too many'.
export function checkForm(values) {
  const errors = {};
  for (const field of FIELDS) {
    const message = CHECKS[field](values?.[field] ?? '');
    if (message) errors[field] = message;
  }
  return errors;
}

export function summaryText(errors) {
  const n = Object.keys(errors).length;
  if (n === 0) return '';
  return n === 1 ? 'There is 1 problem with the form' : `There are ${n} problems with the form`;
}

export function charactersLeft(text, max) {
  const diff = max - String(text ?? '').trim().length;
  if (diff >= 0) return `${diff} ${diff === 1 ? 'character' : 'characters'} left`;
  const over = -diff;
  return `${over} ${over === 1 ? 'character' : 'characters'} too many`;
}
