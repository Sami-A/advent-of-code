//frozen_string_literal: true
//console.log(solveContainerIds([1, 1, 2, 2, 2, 3, 4, 5, 5, 5, 5]));

function solveContainerIds(lines){
    const counts = new Map();
    for (const line of lines){
        const id = Number(line);
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }

    const keep3 = (list, entry, compare) =>{
        if(list.length < 3 || compare(entry[1], list[2][1]) < 0){
            list.push(entry);
            list.sort((a,b) => compare(a[1], b[1]));
            if(list.length > 3) list.pop();
        }
    }

    const least = [];
    const most = [];

    for (const entry of counts){
        keep3(least, entry, (a,b) => a-b);//smallest
        keep3(most, entry, (a,b) => b-a);//largest
    }

     const multiply = (list) => list.reduce((acc, [id]) => acc*id, 1);

     return {
        part1: multiply(most),
        part2: multiply(least)
     }
}