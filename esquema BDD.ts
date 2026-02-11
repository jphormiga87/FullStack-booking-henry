interface User {
    first_name: string;
    last_name: string;
    email: string;
    birthdate: Date;
    active: boolean;
    activeSince: Date;
}

interface Appointment {
    daate: Date;
    time: string;
    reservedBy: User;
    active: boolean;
}

interface Credentials {
    user: User;
    password: string;
    username: string;
}

