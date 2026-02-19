import { useEffect, useState } from 'react';

function useFetch(url){
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(()=>{
        const fetchData = async () => {
            try{
                const response = await fetch(url)

                if(!response){
                    throw new Error('Error fetch  404')
                }

                const result = await response.json();


                setData(result);
            }catch(err){
                setError(err.message);
            }finally{
                setLoading(false);
            }
        }

        fetchData();
    },[url])

    return { loading, data, error };
}

export default useFetch