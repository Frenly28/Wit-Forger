const generatedQuotes = document.querySelector('.generated-quotes');
const quotesBtn = document.querySelector('.quotes-button');
const author = document.querySelector('.author');
const category = document.querySelector('.category');

const apiKey = 'dh+uhZLEWXxxbBjdn4TF8A==CJaNtSBb4p2Qp7fY';

const options = {
  method: 'GET',
  headers: {
    'X-Api-Key': apiKey,
  },
};

const apiURL = 'https://api.api-ninjas.com/v1/quotes';

async function fetchQuotes() {
  try {
    generatedQuotes.innerHTML = 'Generating...';
    quotesBtn.disabled = true;
    quotesBtn.innerText = 'Loading...';
    category.innerHTML = '';
    author.innerHTML = '';

    const response = await fetch(apiURL, options);
    const data = await response.json();
    generatedQuotes.innerHTML = data[0].quote;
    category.innerHTML = `Category: ${data[0].category.toUpperCase()}`;
    author.innerHTML = `- ${data[0].author}`;

    quotesBtn.innerText = '+1 WISDOM';
    quotesBtn.disabled = false;

    console.log(data);
  } catch (error) {
    generatedQuotes.innerHTML = 'An error has occurred...';
    quotesBtn.innerText = '+1 WISDOM';
    quotesBtn.disabled = false;
    console.log(error);
  }
}

quotesBtn.addEventListener('click', fetchQuotes);
