/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

export class JstProjectEntity {
  public id: string;
  public name: string;
  public description: string;
  public isPublic: boolean;
  public createdAt: Date;

  constructor(
    id: string,
    name: string,
    description: string,
    isPublic: boolean,
    createdAt: Date,
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.isPublic = isPublic;
    this.createdAt = createdAt;
  }
}
