const cheerio = require('cheerio');

(async () => {
    const url= 'https://vtop.vit.ac.in/vtop/content';
    const response = await fetch(url);

    const $ = cheerio.load(await response.text());
    console.log($.html());

    const title = $('h1').text();
    const text = $('p').text();
    const link = $('a').attr('href');

    console.log(title);
    console.log(text);
    console.log(link);
}) ();