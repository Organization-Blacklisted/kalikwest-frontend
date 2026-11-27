import { useQuery } from "@tanstack/react-query";
import { getCreativeWork } from "@/api/creativeWork.api";
import { mapCreativeWork } from "@/mapper/creativeWorkMapper/creativeWork.mapper";

const fetchCreativeWork = async ({ signal }) => {
  const res = await getCreativeWork({ signal });
  return mapCreativeWork(res?.data?.data);
};

const useCreativeWork = () => {
  return useQuery({
    queryKey: ["creative-work"],
    queryFn: fetchCreativeWork,
  });
};

export default useCreativeWork;
