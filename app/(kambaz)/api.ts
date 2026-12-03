export async function api<T=any>(path:string, method="GET", body?:unknown):Promise<T>{
 const token=typeof window!=="undefined"?sessionStorage.getItem("kambaz-token"):null;
 const res=await fetch(`${process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000"}${path}`,{method,headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!res.ok)throw new Error(`HTTP ${res.status}`);return res.status===204?undefined as T:res.json();
}
