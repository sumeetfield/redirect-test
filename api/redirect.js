export default function handler(req, res) {
  const referer = req.headers.referer || '';
  const facebookHosts = ['facebook.com', 'fb.com'];

  // Check if referer is from Facebook
  const isFacebookReferer = facebookHosts.some(host => referer.includes(host));

  if (isFacebookReferer) {
    // Redirect to rajputsclub.com
    res.writeHead(302, { Location: 'https://www.rajputsclub.com/' });
    res.end();
  } else {
    // Otherwise send a normal response or your home page content
    res.status(200).send('Welcome to HomePro. No redirect.');
  }
}
