export async function getUsers() {
    let response = await fetch("./src/data/users.json");
    if (response.ok) {
        const data = response.json();
        return data;
    }
}

export async function getCountries() {
    let response = await fetch("./src/data/countries.json");
    if (response.ok) {
        const data = response.json();
        return data;
    }
}

export async function getDepartments() {
    let response = await fetch("./src/data/departments.json");
    if (response.ok) {
        const data = response.json();
        return data;
    }
}
