/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

export interface JstSchoolProps {
  id: string;
  jstProjectId: string;

  name: string;
  address: string;

  email: string;
  phone: string;

  szId: string;
  libId: string;
}

export class JstSchoolEntity {
  public readonly id: string;
  public readonly jstProjectId: string;

  public readonly name: string;
  public readonly address: string;

  public readonly email?: string;
  public readonly phone?: string;

  public readonly szId?: string;
  public readonly libId?: string;

  constructor(props: JstSchoolProps) {
    this.id = props.id;
    this.jstProjectId = props.jstProjectId;

    this.name = props.name;
    this.address = props.address;

    this.email = props.email;
    this.phone = props.phone;

    this.szId = props.szId;
    this.libId = props.libId;
  }
}
