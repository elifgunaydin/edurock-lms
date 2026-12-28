from locust import HttpUser, task, between

class ProjeTester(HttpUser):
    wait_time = between(1, 3) # Kullanıcılar tıklamalar arası 1-3 sn bekler

    @task
    def load_courses_api(self):
        self.client.get("/api/v1/courses/")

    @task
    def view_homepage(self):
        self.client.get("/")