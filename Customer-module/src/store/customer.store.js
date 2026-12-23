import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const customerStore = create(
    persist(
        (set) => ({
            customer: null,
            isAuthenticated: false,

            // Save customer details after successful login
            setCustomer: (data) => set({
                customer: data,
                isAuthenticated: true
            }),

            // Update profile image in the common customer data
            setProfileImage: (profile_image) => set((state) => ({
                customer: {
                    ...state.customer,
                    profile_image
                }
            })),

            // Clear customer data after logout
            logout: () => set({
                customer: null,
                isAuthenticated: false
            })
        }),
        {
            name: "transporthub-customer",
            storage: createJSONStorage(() => localStorage)
        }
    )
);

export default customerStore;
