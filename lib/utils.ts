export const kwd=(n:number,locale='en')=>`${new Intl.NumberFormat(locale==='ar'?'ar-KW':'en-KW',{minimumFractionDigits:3,maximumFractionDigits:3}).format(n)} KWD`;
