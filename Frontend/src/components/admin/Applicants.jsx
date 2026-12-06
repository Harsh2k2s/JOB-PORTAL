import  { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';

const Applicants = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const {applicants} = useSelector(store=>store.application);

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/applicants`, { withCredentials: true });
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                console.log(error);
            }
        }
        fetchAllApplicants();
    }, [params.id, dispatch]);
    return (
        <div>  {/*iss Applicants page ke liye sabse pahle Navbar leke aayenge */}
            <Navbar />
            <div className='max-w-7xl mx-auto'>
                <h1 className='font-bold text-xl my-5'>Applicants {applicants?.applications?.length}</h1> {/*kitne Applicants ne iss job ko apply kiye hai,uski length*/}
                {/*iske niche wo sare user aayenge jisne apply kar rakhe hai,iss job ko(toh wo to Table me aayega,iske liye ApplicantsTable banayenge*/}
                <ApplicantsTable />
            </div>
        </div>
    )
}

export default Applicants

//ye applicant page hai,isme dikhega ki iss job kis-kis user ne apply kiya hai => iski path hogi => [${APPLICATION_API_END_POINT}/${params.id}/applicants]

//iski api => "/admin/jobs/:id/applicants"  hogi   => (matlab admin ke andar hi jobs me iss job_id(ke through iss job ko) kis-kis Applicants ne apply kiya hai]
