export function capitalize(text){
  const words = text.split(' ');
  const capsWords = [];
  for(let word of words){
    capsWords.push(word[0].toUpperCase() + word.slice(1).toLowerCase());
  }
  return capsWords.join(' ');
}