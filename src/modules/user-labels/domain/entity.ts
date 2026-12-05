/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

export class UserLabelEntity {
  constructor(
    public id: string,
    public userId: string,
    public name: string,
    public color: string,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}
}
