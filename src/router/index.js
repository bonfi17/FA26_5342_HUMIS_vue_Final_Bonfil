import {createRouter, createWebHistory} from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import UndergraduateStudents from "@/views/Undergrad-Students/UndergraduateStudents.vue";
import Advising from  "@/views/Undergrad-Students/Advising.vue";
import Graduation from  "@/views/Undergrad-Students/Graduation.vue";
import handbook from  "@/views/Undergrad-Students/handbook.vue";
import PhiAlphaTheta from  "@/views/Undergrad-Students/PhiAlphaTheta.vue";
import requirements from  "@/views/Undergrad-Students/requirements.vue";
import scholarships from  "@/views/Undergrad-Students/scholarships.vue";
import StudentAdvisoryCommittee from  "@/views/Undergrad-Students/StudentAdvisoryCommittee.vue";
import undergradLandingpage from"@/views/Undergrad-Students/undergradLandingpage.vue"



const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HumisHomepage,
            meta: {
                prettyName: 'Home page',
                hideMe: true,
            }
        },
        {
            path: '/about',
            name: 'about',
            component: AboutUs,
            meta: {
                prettyName: 'About Us',
            }
        },
        {
            path: '/contact-us',
            name: 'contact-us',
            component: ContactUs,
            meta: {
                prettyName: 'Contact Us!',
            }
        },
        {
            path: '/faculty-and-staff',
            name: 'faculty-and-staff',
            component: FacultyAndStaffLandingPage,
            redirect: {name: 'new-faculty'},
            /* These are this pages's (route's) child routes (or pages) */
            children: [
                {
                    path: 'new-faculty',
                    name: 'new-faculty',
                    component: NewFaculty,
                },
                {
                    path: 'faculty-listing',
                    name: 'faculty-listing',
                    component: FacultyListing,
                },
                {
                    path: 'staff-listing',
                    name: 'staff-listing',
                    component: StaffListing,
                },
                {
                    path: 'faculty-details/:facultyId',
                    name: 'faculty-details',
                    component: FacultyDetails,
                }
            ],
            meta: {
                prettyName: 'Faculty and Staff',
            }

        },
        {
            path: '/Undergraduate-Students',
            name: 'Undergraduate-Students',
            component: UndergraduateStudents,
            redirect: {name: 'undergradLandingpage'},
            children: [
                {
                    path: 'undergradLandingpage',
                    name: 'undergradLandingpage',
                    component: undergradLandingpage,
                },

                {
                    path: 'Advising',
                    name: 'Advising',
                    component: Advising,
                },
                {
                    path: 'Requirements',
                    name: 'Requirements',
                    component: requirements,
                },
                {
                    path: 'Scholarships',
                    name: 'Scholarships',
                    component: scholarships,
                },
                {
                    path: 'Graduation',
                    name: 'Graduation',
                    component: Graduation,

                },
                {
                    path: 'Handbook',
                    name: 'Handbook',
                    component: handbook,
                },
                {
                    path: 'Student-Advisory-Committee',
                    name: 'Student-Advisory-Committee',
                    component: StudentAdvisoryCommittee,
                },
                {
                    path: 'Phi-Alpha-Theta',
                    name: 'Phi-Alpha-Theta',
                    component: PhiAlphaTheta,
                }
            ],
            meta: {
                prettyName: 'UNDERGRADUATE Students',
            }
        }
    ],
})

export default router
