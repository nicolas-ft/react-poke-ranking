import { supabase } from '@/auth/supabaseClient.js'

   // Sign up / create user function
   export const signUp = async (email, password, datas = {}) => {
		try {
			const { data, error } = await supabase.auth.signUp({
				email: email,
				password: password,
				options: {
					data: datas,
				},
			});
			if (error) throw error;
			return data;
		} catch (error) {
			console.error('Error signing up:', error);
			throw error;
		}
	};


	// Sign in / login function
	export const signIn = async (email, password) => {
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email: email,
				password: password,
			});
			if (error) throw error;
			return data;
		} catch (error) {
			console.error('Error signing in:', error);
			throw error;
		}
	};

	// Sign out / logout function
	export const signOut = async () => {
		try {
			const { error } = await supabase.auth.signOut();
			if (error) throw error;
		} catch (error) {
			console.error('Error signing out:', error);
			throw error;
		}
	};

	// Check if logged in
	export const isLoggedIn = async () => {
		try {
			const { data, error } = await supabase.auth.getSession();
			if (error) throw error;
			return true;
		} catch (error) {
			return false;
		}
	};

	// Get current user by session function
	// export const getUser = async () => {
	// 	try {
	// 		const { data: { user }, error } = await supabase.auth.getSession();
	// 		if (error) throw error;

	// 		return user;
	// 	} catch (error) {
	// 		console.error('Error getting user:', error);
	// 		return null;
	// 	}
	// };

	// Get current user
	export async function getUser() {
		const { data: { user } } = await supabase.auth.getUser();
		return user;
	}

	// Get all users
	export async function getAllUser() {
		const { data: { users }, error } = await supabase.auth.admin.listUsers()
		return users;
	}

	// Update user
	export async function updateUserData(infos) {
		const { data, error } = await supabase.auth.updateUser({
			data: infos
		})
	}

	// Function to handle session changes
	export const onAuthStateChange = (callback) => {
	 return supabase.auth.onAuthStateChange((event, session) => {
		 callback(event, session);
	 });
 };