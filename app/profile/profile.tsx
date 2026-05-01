import { cookies } from "next/headers";
const Profile = async () => {
    const cookieStore = await cookies();  
    const email = cookieStore.get("email")?.value || "Utilisateur inconnu";
    return (
        <div>
            <h1>Profile utilisateur</h1>
            <p>Email : {email}</p>
        </div>
    );
}

export default Profile;