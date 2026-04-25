export async function checkNumber(n) 
{
return new Promise((resolve) => 
    {
        setTimeout(() => {
        resolve(n % 2 === 0 ? "even" : "odd");
    },2000);
    });
}
export async function printResult(n) 
{
const result = await checkNumber(n);
console.log(`Number ${n} is : {${result}}`);
}
