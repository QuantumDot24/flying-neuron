// constants.ts
import projectYadraCore from "../assets/yadra_core.png";
import projectYadraQwen from "../assets/yadra_qwen.jpg";
import projectYadraTrain from "../assets/yadra_train.jpg";
import projectYadraLoraEvals from "../assets/yadra_lora_evals.jpg";
import projectYadraLoraLogs from "../assets/yadra_lora_logs.jpg";

import pythonSVG from "../assets/python.svg";
import pytorchSVG from "../assets/pytorch.svg";
import cudaSVG from "../assets/nvidia.svg";
import vulkanSVG from "../assets/vulkan.svg";
import kotlinSVG from "../assets/kotlin.svg";
import javaSVG from "../assets/java.svg";
import androidSVG from "../assets/android.svg";
import springSVG from "../assets/spring.svg";
import cppSVG from "../assets/cplusplus.svg";
import nnapiSVG from "../assets/android.svg";

export const NAVIGATION_LINKS = [
  { label: "About", href: "#hero" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Ángel López",
  headline: "I study how neural networks learn and implement behaviors.",
  subheading:
    "Independent machine learning researcher focused on mechanistic interpretability. I also train, fine-tune and optimize models, and build high-performance GPU systems with C++, CUDA, Vulkan and ARM.",
};

export const PROJECTS = [
  {
    id: 1,
    title: "Yadra",
    meta: "Research",
    family: "Yadra",
    description:
      "Custom deep learning engine — training and inference — built from scratch on Vulkan compute shaders. Features a proprietary .yet serialization format and a shared codebase that runs on both Android and PC. Designed for efficiency on resource-constrained hardware.",
    techStack: ["C++", "Vulkan", "Python", "Custom Runtime"],
    imgSrc: projectYadraCore,
    imgFit: "code",
  },
    {
    id: 2,
    title: "YadraQwen",
    family: "Yadra",
    kind: "Inference",
    description:
      "Android app running quantized Qwen3 0.6B fully on-device via YadraCore. 100% local inference through Vulkan — no cloud dependency, no internet required.",
    techStack: ["Kotlin", "Android", "Vulkan", "LLM", "Quantization"],
    imgSrc: projectYadraQwen,
    imgFit: "square",
    link: "https://github.com/QuantumDot24/YadraQwen",
  },
  {
    id: 3,
    title: "YadraTrain",
    family: "Yadra",
    kind: "Train",
    description:
      "On-device neural network training framework for Android (Mali GPU), built on YadraCore's Vulkan backend. Full pipeline validated end-to-end: MNIST, Fashion-MNIST, CIFAR-10, and autoencoder training entirely on-device, no cloud required.",
    techStack: ["Android", "Vulkan", "C++", "On-Device Training", "GLSL"],
    imgSrc: projectYadraTrain,
    imgFit: "square",
    link: "https://github.com/QuantumDot24/YadraTrain",
  },

  {
  id: 4,
  title: "YadraLoRa",
  family: "Yadra",
  kind: "Fine-tuning",
  description:
    "LoRA fine-tuning of MiniCPM5-1B entirely on a phone CPU (Dimensity 8300 Ultra). Accuracy on 2,000 Emotion test examples went from 53.5% to 90.5% after 59 minutes of training, and PyTorch reproduces the result with the saved adapter.",
  techStack: ["C++", "KleidiAI", "ARM", "LoRA", "Android"],
  images: [projectYadraLoraEvals],
  imgFit: "square",
  link: "https://github.com/QuantumDot24/LoRaApp",
},
];
export const RESEARCH = [
  {
    title: "Towards Mechanistic Plasticity: What Actually Settles When a Model Learns",
    kind: "Research Paper",
    date: "Dec 2026",
    summary:
      "Investigates how internal mechanisms evolve during fine-tuning of MiniCPM5-1B. Rank-1 consensus patches recover full-LoRA performance, while causal interventions reveal interactions between late-layer components and early MLPs. Also examines the relationship between behavioral convergence and internal representational stability. Exploratory study: one model, one task.",
    link: "https://doi.org/10.5281/zenodo.25575984",
   linkLabel: "Read on Zenodo · DOI",
  },
];
export const SKILLS = {
  compute: {
    title: "GPU / Compute",
    subtitle: "Low-level acceleration",
    items: [
      { name: "Vulkan", icon: vulkanSVG, color: "#E63946" },    // 🔴 Rojo
      { name: "CUDA", icon: cudaSVG, color: "#76B900" },
      { name: "ARM", icon: cudaSVG, color: "#76B900" },        // 🟢 Verde
    ],
  },
  ml: {
    title: "ML / Edge AI",
    subtitle: "Training & Inference",
    items: [
      { name: "PyTorch", icon: pytorchSVG, color: "#EE4C2C" },  // 🟠 Naranja
      { name: "Yadra", icon: nnapiSVG, color: "#3DDC84" },      // 🟢 Verde
    ],
  },
  core: {
    title: "Core Languages",
    subtitle: "Foundation",
    items: [
      { name: "C++", icon: cppSVG, color: "#00599C" },          // 🔵 Azul
      { name: "Python", icon: pythonSVG, color: "#3776AB" },    // 🔵 Azul
      { name: "Kotlin", icon: kotlinSVG, color: "#7F52FF" },    // 🟣 Morado
      { name: "Java", icon: javaSVG, color: "#f89820" },        // 🟠 Naranja
    ],
  },
  platforms: {
    title: "Platforms",
    subtitle: "Deployment",
    items: [
      { name: "Android", icon: androidSVG, color: "#3DDC84" },
      { name: "Windows", icon: androidSVG, color: "#3DDC84" },
      { name: "Linux", icon: androidSVG, color: "#3DDC84" },
    ],
  },
};