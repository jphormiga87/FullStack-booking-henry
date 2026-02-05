interface Band {
    name: string;
    genre: string;
    members: User [];
    active: boolean;
}

interface User {
    first_name: string;
    last_name: string;
    email: string;
    birthdate: Date;
    instruments: string [];
    bands: Band [];
    active: boolean;
    activeSince: Date;
}

interface Appointment {
    daate: Date;
    time: string;
    band: Band;
    reservedBy: User;
    active: boolean;
}

interface Credentials {
    user: User;
    password: string;
    username: string;
}

