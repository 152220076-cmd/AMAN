const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost/intan/api-php";

export type UserState = {
  user: {
    id: number;
    name: string;
    avatar: string;
    points: number;
  };
  materials: {
    completedIds: number[];
    total: number;
  };
  quiz: {
    available: boolean;
    attemptCount: number;
    latestScore: number;
  };
  leaderboardRank: number;
};

export type MaterialItem = {
  id: number;
  title: string;
  summary: string;
  body: string[];
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  const json = (await res.json()) as ApiResponse<T>;
  if (!res.ok || !json.success || !json.data) {
    throw new Error(json.message ?? "Request gagal");
  }
  return json.data;
}

export async function login(name: string) {
  return request<{ token: string; user: { id: number; name: string; avatar: string } }>("/login.php", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export async function getState(token: string) {
  return request<UserState>("/state.php", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
}

export async function completeMaterial(token: string, materialId: number) {
  return request<{ completedIds: number[]; availableQuiz: boolean }>("/complete_material.php", {
    method: "POST",
    body: JSON.stringify({ token, material_id: materialId }),
  });
}

export async function getQuiz(token: string) {
  return request<{
    quizEnabled: boolean;
    questions: Array<{
      id: number;
      question: string;
      options: string[];
    }>;
  }>("/quiz.php", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
}

export async function submitQuiz(token: string, answers: Record<number, string>) {
  return request<{
    score: number;
    correctCount: number;
    total: number;
    details: Array<{
      id: number;
      question: string;
      chosen: string;
      correct: string;
      explanation: string;
      isCorrect: boolean;
    }>;
  }>("/submit_quiz.php", {
    method: "POST",
    body: JSON.stringify({ token, answers }),
  });
}

export async function getLeaderboard(token: string) {
  return request<{
    top: Array<{ rank: number; name: string; avatar: string; points: number }>;
    aroundMe: Array<{ rank: number; name: string; avatar: string; points: number }>;
  }>("/leaderboard.php", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
}

export async function getPublicContent() {
  return request<{
    youtubeUrl: string;
    materials: MaterialItem[];
  }>("/public_content.php", {
    method: "GET",
  });
}

export async function adminLogin(username: string, password: string) {
  return request<{
    adminToken: string;
    admin: { id: number; username: string };
  }>("/admin_login.php", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function getAdminContent(adminToken: string) {
  return request<{
    admin: { id: number; username: string };
    youtubeUrl: string;
    materials: MaterialItem[];
    questions: Array<{
      id: number;
      question: string;
      options: string[];
      correct: string;
      explanation: string;
    }>;
  }>("/admin_content.php", {
    method: "POST",
    body: JSON.stringify({ admin_token: adminToken }),
  });
}

export async function saveAdminContent(
  adminToken: string,
  payload: {
    youtubeUrl: string;
    materials: MaterialItem[];
    questions: Array<{
      id: number;
      question: string;
      options: string[];
      correct: string;
      explanation: string;
    }>;
  }
) {
  return request<{
    youtubeUrl: string;
    materials: MaterialItem[];
    questions: Array<{
      id: number;
      question: string;
      options: string[];
      correct: string;
      explanation: string;
    }>;
  }>("/admin_save_content.php", {
    method: "POST",
    body: JSON.stringify({ admin_token: adminToken, ...payload }),
  });
}

export async function getAdminOverview(adminToken: string) {
  return request<{
    totalUsers: number;
    totalAttempts: number;
    averageScore: number;
    completionRate: number;
    newestUsers: Array<{ name: string; created_at: string }>;
  }>("/admin_overview.php", {
    method: "POST",
    body: JSON.stringify({ admin_token: adminToken }),
  });
}
