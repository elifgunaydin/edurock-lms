"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error" | ""; text: string }>({ type: "", text: "" });

  const [loginData, setLoginData] = useState({
    username: "", 
    password: "",
  });

  const [signupData, setSignupData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    password_confirm: "",
  });

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // 1. AŞAMA: Giriş Yap ve Token Al
      const response = await fetch(`${API_BASE_URL}/api/v1/accounts/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (response.ok) {
        // Token'ı tarayıcıya kaydet (Django varsayılan olarak key veya token dönebilir)
        const token = data.token || data.key || data.access;
        localStorage.setItem("token", token);
        setMessage({ type: "success", text: "Giriş başarılı! Kimliğiniz doğrulanıyor..." });
        
        // 2. AŞAMA: Rolü Öğrenmek İçin Dashboard API'sine Sor
        try {
          const roleResponse = await fetch(`${API_BASE_URL}/api/v1/accounts/dashboard/`, {
            headers: {
              "Authorization": `Token ${token}`, // DİKKAT: Backend'in istediği gibi 'Token' yapıldı
              "Content-Type": "application/json"
            }
          });
          
          if (roleResponse.ok) {
            const roleData = await roleResponse.json();
            
            // Backend'den gelen role göre karar ver
            const userRole = roleData.dashboard_type || "student";
            localStorage.setItem("userRole", userRole); // Rolü hafızaya kaydet

            // Doğru dashboard'a yönlendir
            setTimeout(() => {
              if (userRole === "instructor") {
                router.push("/instructor-dashboard");
              } 
              else if (userRole === "admin") {
                router.push("/admin-dashboard");
              } else {
                router.push("/student-dashboard");
              }
            }, 1000);

          } else {
             localStorage.setItem("userRole", "student");
             setTimeout(() => router.push("/student-dashboard"), 1000);
          }
        } catch (err) {
          localStorage.setItem("userRole", "student");
          setTimeout(() => router.push("/student-dashboard"), 1000);
        }

      } else {
        setMessage({ type: "error", text: data.detail || data.non_field_errors?.[0] || "Giriş başarısız. Lütfen bilgilerinizi kontrol edin." });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Sunucuya bağlanılamadı. Lütfen tekrar deneyin." });
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (signupData.password !== signupData.password_confirm) {
      setMessage({ type: "error", text: "Şifreler eşleşmiyor!" });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/accounts/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });

      const data = await response.json();

      if (response.ok || response.status === 201) {
        setMessage({ type: "success", text: "Kayıt başarılı! Şimdi giriş yapabilirsiniz." });
        setSignupData({ first_name: "", last_name: "", username: "", email: "", password: "", password_confirm: "" });
        
        setTimeout(() => {
          setActiveTab("login");
          setMessage({ type: "", text: "" });
        }, 2000);
      } else {
        const errorMsg = Object.values(data).flat().join(" ") || "Kayıt olurken bir hata oluştu.";
        setMessage({ type: "error", text: errorMsg });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Sunucuya bağlanılamadı. Lütfen tekrar deneyin." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-transparent">
      <section>
        <div className="bg-lightGrey10 dark:bg-lightGrey10-dark relative z-0 overflow-y-visible py-50px md:py-20 lg:py-100px 2xl:pb-150px 2xl:pt-40.5">
          <div>
            <img className="absolute left-0 bottom-0 md:left-[14px] lg:left-[50px] lg:bottom-[21px] 2xl:left-[165px] 2xl:bottom-[60px] animate-move-var z-10" src="/assets/images/herobanner/herobanner__1.png" alt="" />
            <img className="absolute left-0 top-0 lg:left-[50px] lg:top-[100px] animate-spin-slow" src="/assets/images/herobanner/herobanner__2.png" alt="" />
            <img className="absolute right-[30px] top-0 md:right-10 lg:right-[575px] 2xl:top-20 animate-move-var2 opacity-50 hidden md:block" src="/assets/images/herobanner/herobanner__3.png" alt="" />
            <img className="absolute right-[30px] top-[212px] md:right-10 md:top-[157px] lg:right-[45px] lg:top-[100px] animate-move-hor" src="/assets/images/herobanner/herobanner__5.png" alt="" />
          </div>
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl md:text-size-40 2xl:text-size-55 font-bold text-blackColor dark:text-blackColor-dark mb-7 md:mb-6 pt-3">
                {activeTab === "login" ? "Log In" : "Sign Up"}
              </h1>
              <ul className="flex gap-1 justify-center">
                <li>
                  <Link href="/" className="text-lg text-blackColor2 dark:text-blackColor2-dark">
                    Home <i className="icofont-simple-right" />
                  </Link>
                </li>
                <li><span className="text-lg text-blackColor2 dark:text-blackColor2-dark">{activeTab === "login" ? "Log In" : "Sign Up"}</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="container py-100px">
          <div className="tab md:w-2/3 mx-auto">
            
            {message.text && (
              <div className={`p-4 mb-4 rounded font-medium text-center ${message.type === "error" ? "bg-red-100 text-red-600 border border-red-300" : "bg-green-100 text-green-700 border border-green-300"}`}>
                {message.text}
              </div>
            )}

            <div className="tab-links grid grid-cols-2 gap-11px text-blackColor text-lg lg:text-size-22 font-semibold font-hind mb-43px mt-30px md:mt-0">
              <button 
                onClick={() => { setActiveTab("login"); setMessage({ type: "", text: "" }); }}
                className={`py-9px lg:py-6 hover:text-primaryColor dark:text-whiteColor dark:hover:text-primaryColor dark:hover:bg-whiteColor-dark hover:bg-white relative group/btn shadow-bottom hover:shadow-bottom dark:shadow-standard-dark disabled:cursor-pointer rounded-standard ${activeTab === "login" ? "bg-white" : "bg-lightGrey7 dark:bg-lightGrey7-dark"}`}
              >
                <span className={`absolute h-1 bg-primaryColor top-0 left-0 transition-all duration-300 ${activeTab === "login" ? "w-full" : "w-0 group-hover/btn:w-full"}`} />
                Login
              </button>
              <button 
                onClick={() => { setActiveTab("signup"); setMessage({ type: "", text: "" }); }}
                className={`py-9px lg:py-6 hover:text-primaryColor dark:hover:text-primaryColor dark:text-whiteColor hover:bg-white dark:hover:bg-whiteColor-dark relative group/btn hover:shadow-bottom dark:shadow-standard-dark disabled:cursor-pointer rounded-standard ${activeTab === "signup" ? "bg-white" : "bg-lightGrey7 dark:bg-lightGrey7-dark"}`}
              >
                <span className={`absolute h-1 bg-primaryColor top-0 left-0 transition-all duration-300 ${activeTab === "signup" ? "w-full" : "w-0 group-hover/btn:w-full"}`} />
                Sign up
              </button>
            </div>
            
            <div className="shadow-container bg-whiteColor dark:bg-whiteColor-dark pt-10px px-5 pb-10 md:p-50px md:pt-30px rounded-5px">
              <div className="tab-contents">
                
                <div className={`${activeTab === "login" ? "block opacity-100" : "hidden opacity-0"} transition-opacity duration-150 ease-linear`}>
                  <div className="text-center">
                    <h3 className="text-size-32 font-bold text-blackColor dark:text-blackColor-dark mb-2 leading-normal">Login</h3>
                    <p className="text-contentColor dark:text-contentColor-dark mb-15px">
                      Don't have an account yet?{" "}
                      <button type="button" onClick={() => setActiveTab("signup")} className="hover:text-primaryColor relative after:absolute after:left-0 after:bottom-0.5 after:w-0 after:h-0.5 after:bg-primaryColor after:transition-all after:duration-300 hover:after:w-full">
                        Sign up for free
                      </button>
                    </p>
                  </div>
                  <form onSubmit={handleLoginSubmit} className="pt-25px" data-aos="fade-up">
                    <div className="mb-25px">
                      <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Username</label>
                      <input 
                        type="text" 
                        name="username"
                        value={loginData.username}
                        onChange={handleLoginChange}
                        required
                        placeholder="Your username" 
                        className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" 
                      />
                    </div>
                    <div className="mb-25px">
                      <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Password</label>
                      <input 
                        type="password" 
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required
                        placeholder="Password" 
                        className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" 
                      />
                    </div>
                    <div className="text-contentColor dark:text-contentColor-dark flex items-center justify-between">
                      <div className="flex items-center">
                        <input type="checkbox" id="remember" className="w-18px h-18px mr-2 block box-content" />
                        <label htmlFor="remember">Remember me</label>
                      </div>
                      <div>
                        <Link href="#" className="hover:text-primaryColor relative after:absolute after:left-0 after:bottom-0.5 after:w-0 after:h-0.5 after:bg-primaryColor after:transition-all after:duration-300 hover:after:w-full">
                          Forgot your password?
                        </Link>
                      </div>
                    </div>
                    <div className="my-25px text-center">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px w-full border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark disabled:opacity-70"
                      >
                        {loading ? "Logging in..." : "Log in"}
                      </button>
                    </div>
                  </form>
                </div>

                <div className={`${activeTab === "signup" ? "block opacity-100" : "hidden opacity-0"} transition-opacity duration-150 ease-linear`}>
                  <div className="text-center">
                    <h3 className="text-size-32 font-bold text-blackColor dark:text-blackColor-dark mb-2 leading-normal">Sign Up</h3>
                    <p className="text-contentColor dark:text-contentColor-dark mb-15px">
                      Already have an account?{" "}
                      <button type="button" onClick={() => setActiveTab("login")} className="hover:text-primaryColor relative after:absolute after:left-0 after:bottom-0.5 after:w-0 after:h-0.5 after:bg-primaryColor after:transition-all after:duration-300 hover:after:w-full">
                        Log In
                      </button>
                    </p>
                  </div>
                  <form onSubmit={handleSignupSubmit} className="pt-25px" data-aos="fade-up">
                    <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-30px gap-y-25px mb-25px">
                      <div>
                        <label className="text-contentColor dark:text-contentColor-dark mb-10px block">First Name</label>
                        <input type="text" name="first_name" value={signupData.first_name} onChange={handleSignupChange} required placeholder="First Name" className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" />
                      </div>
                      <div>
                        <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Last Name</label>
                        <input type="text" name="last_name" value={signupData.last_name} onChange={handleSignupChange} required placeholder="Last Name" className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-30px gap-y-25px mb-25px">
                      <div>
                        <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Username</label>
                        <input type="text" name="username" value={signupData.username} onChange={handleSignupChange} required placeholder="Username" className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" />
                      </div>
                      <div>
                        <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Email</label>
                        <input type="email" name="email" value={signupData.email} onChange={handleSignupChange} required placeholder="Your Email" className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-30px gap-y-25px mb-25px">
                      <div>
                        <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Password</label>
                        <input type="password" name="password" value={signupData.password} onChange={handleSignupChange} required placeholder="Password" className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" />
                      </div>
                      <div>
                        <label className="text-contentColor dark:text-contentColor-dark mb-10px block">Re-Enter Password</label>
                        <input type="password" name="password_confirm" value={signupData.password_confirm} onChange={handleSignupChange} required placeholder="Re-Enter Password" className="w-full h-52px leading-52px pl-5 bg-transparent text-sm focus:outline-none text-contentColor dark:text-contentColor-dark border border-borderColor dark:border-borderColor-dark placeholder:text-placeholder placeholder:opacity-80 font-medium rounded" />
                      </div>
                    </div>
                    <div className="text-contentColor dark:text-contentColor-dark flex items-center">
                      <input type="checkbox" id="accept-pp" required className="w-18px h-18px mr-2 block box-content" />
                      <label htmlFor="accept-pp">Accept the Terms and Privacy Policy</label>
                    </div>
                    <div className="mt-25px text-center">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="text-size-15 text-whiteColor bg-primaryColor px-25px py-10px w-full border border-primaryColor hover:text-primaryColor hover:bg-whiteColor inline-block rounded group dark:hover:text-whiteColor dark:hover:bg-whiteColor-dark disabled:opacity-70"
                      >
                        {loading ? "Signing up..." : "Sign Up"}
                      </button>
                    </div>
                  </form>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}