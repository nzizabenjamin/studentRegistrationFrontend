import React from 'react';
function Addition() {
    let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let sum = array.map((number)=>number*2).reduce((a,b)=>a+b,0);
    return(
        <><div>
            <h1>The sum of double the numbers from 1 to 10 is: {sum}</h1>
        </div><div>
                <ul>
                    {array.map((number, index) => <li key={index}>
                        {number % 2 === 0 ? `${number} is even` : `${number} is odd`}
                    </li>)}
                </ul>

            </div>
            <div>
                <button>Add</button>
            </div>
            </>
    )
  
}
export default Addition;