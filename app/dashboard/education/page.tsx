import EducationManager from "@/components/dashboard/pages/education/education-manager";

export default async function EducationPage() {


    const res = await fetch('https://portfolio-sigma-dun-f7kpokp1ad.vercel.app/api/education');

    const resData = await res.json();

    const data = resData.data;

    return (
        <EducationManager
            educationItems={data ?? []}
        />
    );
}
