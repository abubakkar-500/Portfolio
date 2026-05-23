import { type User, type InsertUser, type Contact, type InsertContact } from "@shared/schema";
import { type PortfolioInfo, type InsertPortfolioInfo } from "@shared/schema";
import { type Skill, type InsertSkill } from "@shared/schema";
import { type Experience, type InsertExperience } from "@shared/schema";
import { type Education, type InsertEducation } from "@shared/schema";
import { type Project, type InsertProject } from "@shared/schema";
import { type Certification, type InsertCertification } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Contacts
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // Portfolio Info
  getPortfolioInfo(): Promise<PortfolioInfo | undefined>;
  updatePortfolioInfo(info: Partial<PortfolioInfo>): Promise<PortfolioInfo>;
  
  // Skills
  getSkills(): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  updateSkill(id: string, skill: Partial<Skill>): Promise<Skill>;
  deleteSkill(id: string): Promise<void>;
  
  // Experience
  getExperience(): Promise<Experience[]>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  updateExperience(id: string, experience: Partial<Experience>): Promise<Experience>;
  deleteExperience(id: string): Promise<void>;
  
  // Education
  getEducation(): Promise<Education[]>;
  createEducation(education: InsertEducation): Promise<Education>;
  updateEducation(id: string, education: Partial<Education>): Promise<Education>;
  deleteEducation(id: string): Promise<void>;
  
  // Projects
  getProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<Project>): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  
  // Certifications
  getCertifications(): Promise<Certification[]>;
  createCertification(cert: InsertCertification): Promise<Certification>;
  updateCertification(id: string, cert: Partial<Certification>): Promise<Certification>;
  deleteCertification(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;
  private portfolioInfo: Map<string, PortfolioInfo>;
  private skills: Map<string, Skill>;
  private experience: Map<string, Experience>;
  private education: Map<string, Education>;
  private projects: Map<string, Project>;
  private certifications: Map<string, Certification>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.portfolioInfo = new Map();
    this.skills = new Map();
    this.experience = new Map();
    this.education = new Map();
    this.projects = new Map();
    this.certifications = new Map();
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Contacts
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  // Portfolio Info
  async getPortfolioInfo(): Promise<PortfolioInfo | undefined> {
    return Array.from(this.portfolioInfo.values())[0];
  }

  async updatePortfolioInfo(info: Partial<PortfolioInfo>): Promise<PortfolioInfo> {
    const existing = await this.getPortfolioInfo();
    if (existing) {
      const updated = { ...existing, ...info, updatedAt: new Date() };
      this.portfolioInfo.set(existing.id, updated);
      return updated;
    }
    throw new Error("Portfolio info not found");
  }

  // Skills
  async getSkills(): Promise<Skill[]> {
    return Array.from(this.skills.values()).sort((a, b) => a.order - b.order);
  }

  async createSkill(skill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const newSkill: Skill = { ...skill, id };
    this.skills.set(id, newSkill);
    return newSkill;
  }

  async updateSkill(id: string, skill: Partial<Skill>): Promise<Skill> {
    const existing = this.skills.get(id);
    if (!existing) throw new Error("Skill not found");
    const updated = { ...existing, ...skill };
    this.skills.set(id, updated);
    return updated;
  }

  async deleteSkill(id: string): Promise<void> {
    this.skills.delete(id);
  }

  // Experience
  async getExperience(): Promise<Experience[]> {
    return Array.from(this.experience.values()).sort((a, b) => a.order - b.order);
  }

  async createExperience(exp: InsertExperience): Promise<Experience> {
    const id = randomUUID();
    const newExp: Experience = { ...exp, id };
    this.experience.set(id, newExp);
    return newExp;
  }

  async updateExperience(id: string, exp: Partial<Experience>): Promise<Experience> {
    const existing = this.experience.get(id);
    if (!existing) throw new Error("Experience not found");
    const updated = { ...existing, ...exp };
    this.experience.set(id, updated);
    return updated;
  }

  async deleteExperience(id: string): Promise<void> {
    this.experience.delete(id);
  }

  // Education
  async getEducation(): Promise<Education[]> {
    return Array.from(this.education.values());
  }

  async createEducation(edu: InsertEducation): Promise<Education> {
    const id = randomUUID();
    const newEdu: Education = { ...edu, id };
    this.education.set(id, newEdu);
    return newEdu;
  }

  async updateEducation(id: string, edu: Partial<Education>): Promise<Education> {
    const existing = this.education.get(id);
    if (!existing) throw new Error("Education not found");
    const updated = { ...existing, ...edu };
    this.education.set(id, updated);
    return updated;
  }

  async deleteEducation(id: string): Promise<void> {
    this.education.delete(id);
  }

  // Projects
  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => a.order - b.order);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const id = randomUUID();
    const newProject: Project = { ...project, id };
    this.projects.set(id, newProject);
    return newProject;
  }

  async updateProject(id: string, project: Partial<Project>): Promise<Project> {
    const existing = this.projects.get(id);
    if (!existing) throw new Error("Project not found");
    const updated = { ...existing, ...project };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<void> {
    this.projects.delete(id);
  }

  // Certifications
  async getCertifications(): Promise<Certification[]> {
    return Array.from(this.certifications.values()).sort((a, b) => a.order - b.order);
  }

  async createCertification(cert: InsertCertification): Promise<Certification> {
    const id = randomUUID();
    const newCert: Certification = { ...cert, id };
    this.certifications.set(id, newCert);
    return newCert;
  }

  async updateCertification(id: string, cert: Partial<Certification>): Promise<Certification> {
    const existing = this.certifications.get(id);
    if (!existing) throw new Error("Certification not found");
    const updated = { ...existing, ...cert };
    this.certifications.set(id, updated);
    return updated;
  }

  async deleteCertification(id: string): Promise<void> {
    this.certifications.delete(id);
  }
}

export const storage = new MemStorage();
