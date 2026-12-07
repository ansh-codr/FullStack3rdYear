async function getUserID() {
    return new Promise((resolve , reject)=>{
        setTimeout(()=> {
            return resolve(1)
        },1000);
    });
}


async function getUserDetails(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: id,
                name: "ABCD"
            });
        }, 1000);
    });
}

async function test() {
    const id = await getUserID();
    const details = await getUserDetails(id);
    console.log(details);
}

test();