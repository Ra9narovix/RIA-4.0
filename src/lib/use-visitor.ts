"use client";

import { useEffect, useState } from "react";

type VisitorProfile = {
  email?: string | null;
  name?: string | null;
  company?: string | null;
  phone?: string | null;
  jobTitle?: string | null;
  companySize?: string | null;
  formSubmits?: number;
};

type VisitorData = {
  visitorId: string | null;
  profile: VisitorProfile | null;
  isLoading: boolean;
};

export function useVisitor(): VisitorData {
  const [data, setData] = useState<VisitorData>({
    visitorId: null,
    profile: null,
    isLoading: true,
  });

  useEffect(() => {
    fetch("/api/visitor")
      .then((res) => res.json())
      .then((json) =>
        setData({
          visitorId: json.visitorId,
          profile: json.profile,
          isLoading: false,
        })
      )
      .catch(() =>
        setData({ visitorId: null, profile: null, isLoading: false })
      );
  }, []);

  return data;
}
