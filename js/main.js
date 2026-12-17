const apiUrl = "https://weaponapi-bwbtfzfaebe9epg7.swedencentral-01.azurewebsites.net/api";
const baseUrl = `${apiUrl}/weapon`;
const authUrl = `${apiUrl}/auth/login`;

const app = Vue.createApp({
    data() {
        return {
            weapons: [],
            newWeapon: {
                name: '',
                damage: null,
                range: null
            },
            username: '',
            password: '',
            token: localStorage.getItem('token'),
            error: null,
            role: localStorage.getItem('role')
        }
    },
    methods: {
        authHeader() {
            return { headers: { Authorization: `Bearer ${this.token}` } };
        },
        handleError(ex) {
            if (ex.response && ex.response.status === 401) {
                this.error = 'Du er ikke logget ind, eller dit login er udløbet.';
                this.logout();
            } else if (ex.response && ex.response.status === 403) {
                this.error = 'Du har ikke rettigheder til det (kræver Admin).';
            } else {
                this.error = ex.message;
            }
        },
        async login() {
            try {
                const response = await axios.post(authUrl, {
                    username: this.username,
                    password: this.password
                });
                this.token = response.data.token;
                this.role = response.data.role;
                localStorage.setItem('role', this.role);
                localStorage.setItem('token', this.token);
                this.password = '';
                this.error = null;
                await this.getAll();
            } catch (ex) {
                this.error = 'Login fejlede. Tjek brugernavn og adgangskode.';
            }
        },
        logout() {
            this.role = null;
            localStorage.removeItem('role');
            this.token = null;
            this.weapons = [];
            localStorage.removeItem('token');
        },
        async getAll() {
            try {
                const response = await axios.get(baseUrl);
                this.weapons = response.data;
            } catch (ex) {
                this.handleError(ex);
            }
        },
        async getById(id) {
            try {
                const response = await axios.get(`${baseUrl}/${id}`);
                return response.data;
            } catch (ex) {
                this.handleError(ex);
            }
        },
        async addWeapon() {
            try {
                await axios.post(baseUrl, this.newWeapon, this.authHeader());
                this.newWeapon = { name: '', damage: null, range: null };
                this.error = null;
                await this.getAll();
            } catch (ex) {
                this.handleError(ex);
            }
        },
        async updateWeapon(weapon) {
            const updated = {
                name: prompt("Nyt navn:", weapon.name),
                damage: Number(prompt("Ny damage:", weapon.damage)),
                range: Number(prompt("Ny range:", weapon.range))
            };

            try {
                await axios.put(`${baseUrl}/${weapon.id}`, updated, this.authHeader());
                await this.getAll();
            } catch (ex) {
                this.handleError(ex);
            }
        }
    },
    mounted() {
        if (this.token) this.getAll();
    }
});

app.mount('#app');