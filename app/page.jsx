import Users from "@/components/Users";

async function fetchUsers() {
  try {
    const res = await fetch('https://reqres.in/api/users');
    
    
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

async function HomePage() {
  const users = await fetchUsers();
  return <Users users={users} />;
}

export default HomePage;
